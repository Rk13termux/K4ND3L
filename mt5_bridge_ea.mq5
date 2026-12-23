//+------------------------------------------------------------------+
//|                                           mt5_bridge_ea.mq5      |
//|                                     Copyright 2026, K4ND3L  |
//|                                      K4ND3L Terminal     |
//|                                                                  |
//|  EA puente MT5 <-> bridge local (http://127.0.0.1:8100)           |
//|  - Heartbeat: cuenta, posiciones y órdenes                        |
//|  - Poll: getRates, getSymbols, orderPlace, closePosition          |
//+------------------------------------------------------------------+
#property copyright "Copyright 2026, K4ND3L"
#property link      "http://127.0.0.1:8080"
#property version   "2.00"

//--- Entradas
input string bridge_host  = "127.0.0.1";  // Host del bridge
input int    bridge_port  = 8100;         // Puerto del bridge
input int    heartbeat_ms = 3000;         // Heartbeat (ms)
input int    poll_ms      = 1000;         // Polling (ms)

//--- Estado
ulong last_hb   = 0;
ulong last_poll = 0;
long  symbols_seq    = -1;
int   symbols_cursor = 0;

//+------------------------------------------------------------------+
//| Inicialización                                                   |
//+------------------------------------------------------------------+
int OnInit()
  {
   if(!EventSetMillisecondTimer(250))
     {
      Print("No se pudo crear el timer: ", GetLastError());
      return(INIT_FAILED);
     }
   last_hb   = GetTickCount64();
   last_poll = GetTickCount64();
   Print("EA puente iniciado -> http://", bridge_host, ":", bridge_port);
   return(INIT_SUCCEEDED);
  }
//+------------------------------------------------------------------+
void OnDeinit(const int reason)
  {
   EventKillTimer();
  }
//+------------------------------------------------------------------+
void OnTimer()
  {
   ulong now = GetTickCount64();

   if(now - last_hb >= (ulong)heartbeat_ms)
     {
      last_hb = now;
      SendHeartbeat();
     }

   if(now - last_poll >= (ulong)poll_ms)
     {
      last_poll = now;
      PollCommands();
     }

   // Envío por lotes del catálogo de símbolos
   if(symbols_seq > 0)
      SendSymbolsBatch();
  }
//+------------------------------------------------------------------+
//| Petición HTTP. Devuelve el código HTTP o -1 si falla              |
//+------------------------------------------------------------------+
int Http(const string method, const string path, const string body, string &response)
  {
   string url     = "http://" + bridge_host + ":" + IntegerToString(bridge_port) + path;
   string headers = "Content-Type: text/plain\r\n";
   uchar  data[];
   uchar  result[];
   string result_headers;

   int len = StringLen(body);
   if(len > 0)
      StringToCharArray(body, data, 0, len, CP_UTF8);
   else
      ArrayResize(data, 0);

   ResetLastError();
   int code = WebRequest(method, url, headers, 5000, data, result, result_headers);

   if(code == -1)
     {
      response = "";
      return(-1);
     }

   response = CharArrayToString(result, 0, WHOLE_ARRAY, CP_UTF8);
   return(code);
  }
//+------------------------------------------------------------------+
//| Escapa comillas y saltos de línea para JSON                       |
//+------------------------------------------------------------------+
string Esc(const string s)
  {
   string out = s;
   StringReplace(out, "\"", "'");
   StringReplace(out, "\n", " ");
   StringReplace(out, "\r", " ");
   StringReplace(out, "\\", "/");
   return out;
  }
//+------------------------------------------------------------------+
//| Envía heartbeat con cuenta, posiciones y órdenes                  |
//+------------------------------------------------------------------+
void SendHeartbeat()
  {
   string payload = "{\"account\":{";
   payload += "\"login\":"      + IntegerToString(AccountInfoInteger(ACCOUNT_LOGIN));
   payload += ",\"server\":\""  + Esc(AccountInfoString(ACCOUNT_SERVER)) + "\"";
   payload += ",\"name\":\""    + Esc(AccountInfoString(ACCOUNT_NAME)) + "\"";
   payload += ",\"currency\":\"" + AccountInfoString(ACCOUNT_CURRENCY) + "\"";
   payload += ",\"leverage\":"  + IntegerToString(AccountInfoInteger(ACCOUNT_LEVERAGE));
   payload += ",\"balance\":"   + DoubleToString(AccountInfoDouble(ACCOUNT_BALANCE), 2);
   payload += ",\"equity\":"    + DoubleToString(AccountInfoDouble(ACCOUNT_EQUITY), 2);
   payload += ",\"margin\":"    + DoubleToString(AccountInfoDouble(ACCOUNT_MARGIN), 2);
   payload += ",\"free_margin\":" + DoubleToString(AccountInfoDouble(ACCOUNT_MARGIN_FREE), 2);
   payload += ",\"margin_level\":" + DoubleToString(AccountInfoDouble(ACCOUNT_MARGIN_LEVEL), 2);
   payload += ",\"profit\":"    + DoubleToString(AccountInfoDouble(ACCOUNT_PROFIT), 2);
   payload += "}";

   //--- Posiciones abiertas
   payload += ",\"positions\":[";
   int total = PositionsTotal();
   int written = 0;
   for(int i = 0; i < total; i++)
     {
      ulong ticket = PositionGetTicket(i);
      if(ticket == 0) continue;
      if(written > 0) payload += ",";
      written++;
      payload += "{";
      payload += "\"ticket\":"       + IntegerToString((long)ticket);
      payload += ",\"symbol\":\""    + PositionGetString(POSITION_SYMBOL) + "\"";
      payload += ",\"type\":"        + IntegerToString((int)PositionGetInteger(POSITION_TYPE));
      payload += ",\"volume\":"      + DoubleToString(PositionGetDouble(POSITION_VOLUME), 2);
      payload += ",\"price_open\":"  + DoubleToString(PositionGetDouble(POSITION_PRICE_OPEN), 5);
      payload += ",\"price_current\":" + DoubleToString(PositionGetDouble(POSITION_PRICE_CURRENT), 5);
      payload += ",\"profit\":"      + DoubleToString(PositionGetDouble(POSITION_PROFIT), 2);
      payload += ",\"sl\":"          + DoubleToString(PositionGetDouble(POSITION_SL), 5);
      payload += ",\"tp\":"          + DoubleToString(PositionGetDouble(POSITION_TP), 5);
      payload += "}";
     }
   payload += "]";

   //--- Órdenes pendientes
   payload += ",\"orders\":[";
   int orders = OrdersTotal();
   int owritten = 0;
   for(int i = 0; i < orders; i++)
     {
      ulong ticket = OrderGetTicket(i);
      if(ticket == 0) continue;
      if(owritten > 0) payload += ",";
      owritten++;
      payload += "{";
      payload += "\"ticket\":"      + IntegerToString((long)ticket);
      payload += ",\"symbol\":\""   + OrderGetString(ORDER_SYMBOL) + "\"";
      payload += ",\"type\":"       + IntegerToString((int)OrderGetInteger(ORDER_TYPE));
      payload += ",\"volume\":"     + DoubleToString(OrderGetDouble(ORDER_VOLUME_CURRENT), 2);
      payload += ",\"price\":"      + DoubleToString(OrderGetDouble(ORDER_PRICE_OPEN), 5);
      payload += ",\"sl\":"         + DoubleToString(OrderGetDouble(ORDER_SL), 5);
      payload += ",\"tp\":"         + DoubleToString(OrderGetDouble(ORDER_TP), 5);
      payload += "}";
     }
   payload += "]}";

   string response;
   Http("POST", "/api/ea/heartbeat", payload, response);
  }
//+------------------------------------------------------------------+
//| Envía resultado de un comando                                    |
//+------------------------------------------------------------------+
void SendResult(long seq, bool ok, int retcode, long ticket, double price, double volume)
  {
   string payload = "{\"seq\":" + IntegerToString(seq);
   payload += ",\"ok\":"       + (ok ? "true" : "false");
   payload += ",\"retcode\":" + IntegerToString(retcode);
   payload += ",\"ticket\":"  + IntegerToString(ticket);
   payload += ",\"price\":"   + DoubleToString(price, 5);
   payload += ",\"volume\":"  + DoubleToString(volume, 2);
   payload += "}";

   string response;
   Http("POST", "/api/ea/result", payload, response);
  }
//+------------------------------------------------------------------+
//| Polling de comandos                                              |
//+------------------------------------------------------------------+
void PollCommands()
  {
   string response;
   int code = Http("GET", "/api/ea/poll?since=0&format=text", "", response);
   if(code != 200 || StringLen(response) == 0)
      return;

   string lines[];
   int n = StringSplit(response, '\n', lines);
   for(int i = 0; i < n; i++)
     {
      string line = lines[i];
      if(StringSubstr(line, 0, 4) != "CMD|")
         continue;

      string parts[];
      int m = StringSplit(line, '|', parts);
      if(m < 3)
         continue;

      long   seq  = StringToInteger(parts[1]);
      string cmd  = parts[2];
      string args = (m >= 4) ? parts[3] : "";

      if(cmd == "getRates")
         DoGetRates(seq, args);
      else if(cmd == "getSymbols")
        {
         symbols_seq    = seq;
         symbols_cursor = 0;
        }
      else if(cmd == "orderPlace")
         DoOrderPlace(seq, args);
      else if(cmd == "closePosition")
         DoClosePosition(seq, args);
      else if(cmd == "positionModify")
         DoPositionModify(seq, args);
      else if(cmd == "orderModify")
         DoOrderModify(seq, args);
      else if(cmd == "orderCancel")
         DoOrderCancel(seq, args);
     }
  }
//+------------------------------------------------------------------+
//| Valor de un argumento "clave=valor;clave=valor"                  |
//+------------------------------------------------------------------+
string ArgValue(const string args, const string key, const string def_val = "")
  {
   string parts[];
   int n = StringSplit(args, ';', parts);
   for(int i = 0; i < n; i++)
     {
      int eq = StringFind(parts[i], "=");
      if(eq > 0 && StringSubstr(parts[i], 0, eq) == key)
         return StringSubstr(parts[i], eq + 1);
     }
   return def_val;
  }
//+------------------------------------------------------------------+
//| Timeframe del chart -> ENUM_TIMEFRAMES                           |
//+------------------------------------------------------------------+
ENUM_TIMEFRAMES TfFromString(const string tf)
  {
   if(tf == "1m")  return PERIOD_M1;
   if(tf == "5m")  return PERIOD_M5;
   if(tf == "15m") return PERIOD_M15;
   if(tf == "30m") return PERIOD_M30;
   if(tf == "1h")  return PERIOD_H1;
   if(tf == "4h")  return PERIOD_H4;
   if(tf == "1d")  return PERIOD_D1;
   return PERIOD_M5;
  }
//+------------------------------------------------------------------+
//| getRates: sube velas reales al bridge                             |
//+------------------------------------------------------------------+
void DoGetRates(long seq, const string args)
  {
   string symbol   = ArgValue(args, "symbol", "EURUSD");
   string tf       = ArgValue(args, "timeframe", "5m");
   int    count    = (int)StringToInteger(ArgValue(args, "count", "500"));
   if(count < 1) count = 1;
   if(count > 1000) count = 1000;

   MqlRates rates[];
   int copied = CopyRates(symbol, TfFromString(tf), 0, count, rates);

   if(copied <= 0)
     {
      SendResult(seq, false, 4401, 0, 0, 0); // no hay history
      return;
     }

   int digits = (int)SymbolInfoInteger(symbol, SYMBOL_DIGITS);

   string body = "symbol=" + symbol + "\ntimeframe=" + tf + "\n";
   for(int i = 0; i < copied; i++)
     {
      body += IntegerToString((long)rates[i].time) + ";";
      body += DoubleToString(rates[i].open, digits) + ";";
      body += DoubleToString(rates[i].high, digits) + ";";
      body += DoubleToString(rates[i].low, digits) + ";";
      body += DoubleToString(rates[i].close, digits) + ";";
      body += IntegerToString((long)rates[i].tick_volume) + "\n";
     }

   string response;
   int code = Http("POST", "/api/ea/rates", body, response);
   SendResult(seq, code == 200, code, 0, 0, copied);
  }
//+------------------------------------------------------------------+
//| getSymbols: envía el catálogo completo por lotes                  |
//+------------------------------------------------------------------+
void SendSymbolsBatch()
  {
   int total = (int)SymbolsTotal(false); // TODOS los símbolos del broker
   int batch = 25;
   int start = symbols_cursor;
   int end   = start + batch;
   if(end > total) end = total;

   string arr = "";
   for(int i = start; i < end; i++)
     {
      string name = SymbolName(i, false);
      if(StringLen(arr) > 0) arr += ",";
      arr += "{\"symbol\":\"" + name + "\"";
      arr += ",\"description\":\"" + Esc(SymbolInfoString(name, SYMBOL_DESCRIPTION)) + "\"";
      arr += ",\"digits\":"      + IntegerToString((int)SymbolInfoInteger(name, SYMBOL_DIGITS));
      arr += ",\"point\":"       + DoubleToString(SymbolInfoDouble(name, SYMBOL_POINT), 8);
      arr += ",\"contract_size\":" + DoubleToString(SymbolInfoDouble(name, SYMBOL_TRADE_CONTRACT_SIZE), 2);
      arr += ",\"tick_size\":"   + DoubleToString(SymbolInfoDouble(name, SYMBOL_TRADE_TICK_SIZE), 8);
      arr += ",\"tick_value\":"  + DoubleToString(SymbolInfoDouble(name, SYMBOL_TRADE_TICK_VALUE), 8);
      arr += ",\"volume_min\":"  + DoubleToString(SymbolInfoDouble(name, SYMBOL_VOLUME_MIN), 2);
      arr += ",\"volume_max\":"  + DoubleToString(SymbolInfoDouble(name, SYMBOL_VOLUME_MAX), 2);
      arr += ",\"volume_step\":" + DoubleToString(SymbolInfoDouble(name, SYMBOL_VOLUME_STEP), 2);
      arr += ",\"currency_base\":\""   + SymbolInfoString(name, SYMBOL_CURRENCY_BASE) + "\"";
      arr += ",\"currency_profit\":\"" + SymbolInfoString(name, SYMBOL_CURRENCY_PROFIT) + "\"";
      arr += ",\"type\":\""      + SymbolType(name) + "\"";
      arr += ",\"spread\":"      + IntegerToString((int)SymbolInfoInteger(name, SYMBOL_SPREAD));
      arr += ",\"trade_mode\":"  + IntegerToString((int)SymbolInfoInteger(name, SYMBOL_TRADE_MODE));
      arr += "}";
     }

   if(end > start)
     {
      string response;
      Http("POST", "/api/ea/symbols", "{\"symbols\":[" + arr + "]}", response);
     }

   symbols_cursor = end;

   if(end >= total)
     {
      SendResult(symbols_seq, true, 10009, 0, 0, total);
      symbols_seq    = -1;
      symbols_cursor = 0;
     }
  }
//+------------------------------------------------------------------+
//| Tipo de símbolo según su ruta                                    |
//+------------------------------------------------------------------+
string SymbolType(const string name)
  {
   string path = SymbolInfoString(name, SYMBOL_PATH);
   StringToLower(path);
   if(StringFind(path, "crypto") >= 0) return "crypto";
   if(StringFind(path, "stock") >= 0)  return "stock";
   if(StringFind(path, "ind") >= 0)    return "index";
   if(StringFind(path, "metal") >= 0 || StringFind(path, "xau") >= 0 || StringFind(path, "xag") >= 0) return "commodity";
   if(StringFind(path, "energ") >= 0 || StringFind(path, "oil") >= 0) return "commodity";
   return "forex";
  }
//+------------------------------------------------------------------+
//| orderPlace: ejecuta la orden en MT5                              |
//+------------------------------------------------------------------+
void DoOrderPlace(long seq, const string args)
  {
   string symbol = ArgValue(args, "symbol", "EURUSD");
   string side   = ArgValue(args, "side", "buy");
   string type   = ArgValue(args, "type", "market");
   double volume = StringToDouble(ArgValue(args, "volume", "0.01"));
   double price  = StringToDouble(ArgValue(args, "price", "0"));
   double sl     = StringToDouble(ArgValue(args, "sl", "0"));
   double tp     = StringToDouble(ArgValue(args, "tp", "0"));

   MqlTradeRequest req;
   MqlTradeResult  res;
   ZeroMemory(req);
   ZeroMemory(res);

   req.symbol   = symbol;
   req.volume   = volume;
   req.sl       = sl;
   req.tp       = tp;
   req.deviation = 20;
   req.magic    = 20261222;
   req.type_filling = ORDER_FILLING_IOC;

   if(type == "market")
     {
      req.action = TRADE_ACTION_DEAL;
      if(side == "buy")
        {
         req.type  = ORDER_TYPE_BUY;
         req.price = (price > 0) ? price : SymbolInfoDouble(symbol, SYMBOL_ASK);
        }
      else
        {
         req.type  = ORDER_TYPE_SELL;
         req.price = (price > 0) ? price : SymbolInfoDouble(symbol, SYMBOL_BID);
        }
     }
   else
     {
      req.action = TRADE_ACTION_PENDING;
      req.price  = price;
      if(side == "buy")
         req.type = (type == "limit") ? ORDER_TYPE_BUY_LIMIT : ORDER_TYPE_BUY_STOP;
      else
         req.type = (type == "limit") ? ORDER_TYPE_SELL_LIMIT : ORDER_TYPE_SELL_STOP;
     }

   bool sent = OrderSend(req, res);
   bool done = (res.retcode == TRADE_RETCODE_DONE || res.retcode == TRADE_RETCODE_PLACED);
   SendResult(seq, done, (int)res.retcode, (long)res.order, res.price, res.volume);
  }
//+------------------------------------------------------------------+
//| closePosition: cierra una posición                               |
//+------------------------------------------------------------------+
void DoClosePosition(long seq, const string args)
  {
   string symbol = ArgValue(args, "symbol", "");
   long   ticket = StringToInteger(ArgValue(args, "ticket", "0"));

   // Localizar la posición
   ulong found = 0;
   int total = PositionsTotal();
   for(int i = 0; i < total; i++)
     {
      ulong t = PositionGetTicket(i);
      if(t == 0) continue;
      if((ticket > 0 && (long)t == ticket) ||
         (ticket <= 0 && (symbol == "" || PositionGetString(POSITION_SYMBOL) == symbol)))
        {
         found = t;
         break;
        }
     }

   if(found == 0)
     {
      SendResult(seq, false, TRADE_RETCODE_POSITION_CLOSED, 0, 0, 0);
      return;
     }

   MqlTradeRequest req;
   MqlTradeResult  res;
   ZeroMemory(req);
   ZeroMemory(res);

   string sym = PositionGetString(POSITION_SYMBOL);
   int    ptype = (int)PositionGetInteger(POSITION_TYPE);

   req.action    = TRADE_ACTION_DEAL;
   req.position  = found;
   req.symbol    = sym;
   req.volume    = PositionGetDouble(POSITION_VOLUME);
   req.deviation = 20;
   req.magic     = 20261222;
   req.type_filling = ORDER_FILLING_IOC;

   if(ptype == POSITION_TYPE_BUY)
     {
      req.type  = ORDER_TYPE_SELL;
      req.price = SymbolInfoDouble(sym, SYMBOL_BID);
     }
   else
     {
      req.type  = ORDER_TYPE_BUY;
      req.price = SymbolInfoDouble(sym, SYMBOL_ASK);
     }

   bool sent = OrderSend(req, res);
   bool done = (res.retcode == TRADE_RETCODE_DONE);
   SendResult(seq, done, (int)res.retcode, (long)res.order, res.price, res.volume);
  }
//+------------------------------------------------------------------+
//| positionModify: cambia SL/TP de una posición                     |
//+------------------------------------------------------------------+
void DoPositionModify(long seq, const string args)
  {
   long   ticket = StringToInteger(ArgValue(args, "ticket", "0"));
   double sl     = StringToDouble(ArgValue(args, "sl", "0"));
   double tp     = StringToDouble(ArgValue(args, "tp", "0"));
   double price  = StringToDouble(ArgValue(args, "price", "0"));

   // Si solo llega price (diálogo genérico), se usa como SL
   if(sl == 0 && tp == 0 && price > 0)
      sl = price;

   if(!PositionSelectByTicket((ulong)ticket))
     {
      SendResult(seq, false, TRADE_RETCODE_POSITION_CLOSED, ticket, 0, 0);
      return;
     }

   MqlTradeRequest req;
   MqlTradeResult  res;
   ZeroMemory(req);
   ZeroMemory(res);

   req.action   = TRADE_ACTION_SLTP;
   req.position = (ulong)ticket;
   req.symbol   = PositionGetString(POSITION_SYMBOL);
   req.sl       = sl;
   req.tp       = tp;

   bool sent = OrderSend(req, res);
   bool done = (res.retcode == TRADE_RETCODE_DONE || res.retcode == TRADE_RETCODE_PLACED);
   SendResult(seq, done, (int)res.retcode, ticket, res.price, 0);
  }
//+------------------------------------------------------------------+
//| orderModify: modifica una orden pendiente                        |
//+------------------------------------------------------------------+
void DoOrderModify(long seq, const string args)
  {
   long   ticket = StringToInteger(ArgValue(args, "ticket", "0"));
   double price  = StringToDouble(ArgValue(args, "price", "0"));
   double sl     = StringToDouble(ArgValue(args, "sl", "0"));
   double tp     = StringToDouble(ArgValue(args, "tp", "0"));

   if(!OrderSelect((ulong)ticket))
     {
      SendResult(seq, false, TRADE_RETCODE_INVALID_ORDER, ticket, 0, 0);
      return;
     }

   MqlTradeRequest req;
   MqlTradeResult  res;
   ZeroMemory(req);
   ZeroMemory(res);

   req.action = TRADE_ACTION_MODIFY;
   req.order  = (ulong)ticket;
   req.symbol = OrderGetString(ORDER_SYMBOL);
   req.price  = (price > 0) ? price : OrderGetDouble(ORDER_PRICE_OPEN);
   req.sl     = sl;
   req.tp     = tp;

   bool sent = OrderSend(req, res);
   bool done = (res.retcode == TRADE_RETCODE_DONE || res.retcode == TRADE_RETCODE_PLACED);
   SendResult(seq, done, (int)res.retcode, ticket, res.price, 0);
  }
//+------------------------------------------------------------------+
//| orderCancel: elimina una orden pendiente                         |
//+------------------------------------------------------------------+
void DoOrderCancel(long seq, const string args)
  {
   long ticket = StringToInteger(ArgValue(args, "ticket", "0"));

   if(!OrderSelect((ulong)ticket))
     {
      SendResult(seq, false, TRADE_RETCODE_INVALID_ORDER, ticket, 0, 0);
      return;
     }

   MqlTradeRequest req;
   MqlTradeResult  res;
   ZeroMemory(req);
   ZeroMemory(res);

   req.action = TRADE_ACTION_REMOVE;
   req.order  = (ulong)ticket;

   bool sent = OrderSend(req, res);
   bool done = (res.retcode == TRADE_RETCODE_DONE || res.retcode == TRADE_RETCODE_PLACED);
   SendResult(seq, done, (int)res.retcode, ticket, res.price, 0);
  }
//+------------------------------------------------------------------+
void OnTick()
  {
  }
//+------------------------------------------------------------------+
