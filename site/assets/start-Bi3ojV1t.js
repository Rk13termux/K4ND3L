const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["assets/jszip.min-CuYkEcaG.js", "assets/rolldown-runtime-Dd_uD5pT.js"]))) => i.map(i => d[i]);
import {
    i as e
} from "./rolldown-runtime-Dd_uD5pT.js";
import {
    t
} from "./preload-helper-Czpn1I53.js";
import {
    l as n,
    m as r,
    n as i,
    o as a,
    p as o,
    r as s,
    s as c,
    u as l
} from "./types-BUT_bzqT.js";
var u = n().int().min(1).max(2 ** 53 - 1),
    d = n().finite().min(-0xe8d4a51000).max(0xe8d4a51000),
    f = l({
        login: o().regex(/^\d{1,20}$/),
        server: o().min(1).max(100)
    }),
    p = l({
        ticket: u,
        symbol: o().min(1).max(80),
        side: a([`buy`, `sell`]),
        volume: n().finite().positive().max(1e5),
        open_price: d,
        open_time: n().int().min(0).max(4102444800),
        sl: d.nullable(),
        tp: d.nullable()
    });
f.extend({
    ea_version: o().min(1).max(30),
    seq: n().int().min(1).max(2 ** 53 - 1),
    equity: d,
    balance: d,
    positions: i(p).max(1e3).refine(e => new Set(e.map(e => e.ticket)).size === e.length, `duplicate ticket`)
}), f.extend({
    master_ticket: u,
    copy_ticket: u.nullable(),
    action: a([`opened`, `closed`, `modified`, `skipped`, `manual_close`]),
    symbol: o().min(1).max(80),
    volume: n().finite().min(0).max(1e5),
    price: d.nullable(),
    slippage_points: d.nullable(),
    error: o().max(1e3).nullable()
}).superRefine((e, t) => {
    e.action === `manual_close` && ![`closed_by_user`, `closed_by_sl`, `closed_by_tp`, `closed_by_stopout`].includes(e.error ?? ``) && t.addIssue({
        code: `custom`,
        message: `manual_close requires a supported close reason`
    })
}), l({
    partner_link: r([c(``), o().url().max(500).refine(e => e.startsWith(`https://`))]),
    partner_signup_link: o().url().max(500).refine(e => e.startsWith(`https://`)),
    partner_code: o().regex(/^[A-Za-z0-9]{1,50}$/),
    support_chat_link: o().url().max(500).refine(e => e.startsWith(`https://`)),
    min_deposit: n().finite().min(0).max(1e9),
    fee_pct: n().finite().min(0).max(100),
    master_account: o().uuid().nullable(),
    close_all: s(),
    support_whatsapp: o().regex(/^\+?[0-9 ]{0,25}$/).default(``),
    modo_academia: s().default(!0),
    onboarding_video_url: r([c(``), o().url().max(1e3).refine(e => e.startsWith(`https://`))]).default(``)
}), l({
    account_id: o().uuid(),
    mode: a([`proportional`, `fixed`]).default(`proportional`),
    multiplier: n().finite().min(.5).max(2).default(1),
    fixed_lot: n().finite().positive().max(100).nullable().default(null),
    below_min: a([`skip`, `min`]).default(`min`),
    max_lot: n().finite().positive().max(100).default(5),
    paused: s().default(!1),
    close_all: s().default(!1)
}).refine(e => e.mode !== `fixed` || e.fixed_lot !== null, `fixed_lot required`);

function m(e, t = Date.now()) {
    return e.installed ? e.referralStatus === `pending` ? `referralPending` : e.referralStatus === `rejected` ? `referralRejected` : e.overdue ? `overdue` : e.unlinked ? `unlinked` : e.pausedReason === `operacion_manual` && e.paused ? `manualPaused` : e.pausedReason === `cierre_manual` && e.paused ? `manualClosePaused` : e.paused ? `paused` : !e.masterAt || t - Date.parse(e.masterAt) >= 6e4 ? `stale` : !e.syncAt || t - Date.parse(e.syncAt) >= 3e5 ? `eaOffline` : `copying` : `missing`
}

function h(e) {
    let t = p.array().safeParse(e);
    return t.success ? t.data : []
}
var g = [`/dashboard/academia`, `/dashboard/graficos`, `/dashboard/replay`, `/dashboard/modo-clase`, `/dashboard/en-vivo`, `/dashboard/radar`, `/dashboard/consejos`, `/dashboard/estrategias`, `/dashboard/indices`, `/dashboard/objetivos`, `/dashboard/operar`, `/dashboard/senales`, `/dashboard/curso`];

function _(e) {
    return g.some(t => e === t || e.startsWith(`${t}/`))
}
var v = [`/dashboard/posiciones`, `/dashboard/facturas`, `/dashboard/pagar`, `/dashboard/avisos`, `/dashboard/instalacion`, `/dashboard/como-opero`, `/dashboard/aprende`, `/dashboard/soporte`, `/dashboard/reglas`];

function y(e) {
    return v.some(t => e === t || e.startsWith(`${t}/`))
}

function b(e) {
    let t = e.isStudent && !e.isOwner,
        n = e.copyVisible && e.copyActive !== !1;
    return {
        master: e.isOwner,
        student: t,
        copy: n,
        studentOnly: !e.isOwner && !n,
        copyOffer: t && e.copyVisible && !n
    }
}
async function x(n, r) {
    let {
        default: i
    } = await t(async () => {
        let {
            default: t
        } = await import(`./jszip.min-CuYkEcaG.js`).then(t => e(t.default, 1));
        return {
            default: t
        }
    }, __vite__mapDeps([0, 1])), a = new i;
    return a.file(`Vigia_Copy.ex5`, n), a.file(`Instalar_Vigia.bat`, r), a.generateAsync({
        type: `uint8array`
    })
}

function S(e) {
    return e === `skip` ? `skip` : `min`
}
var C = {
        menu: `Empezar`,
        title: `Deja tu copy funcionando`,
        sub: `Cinco pasos cortos. Tu avance se guarda solo.`,
        stepNames: [`Cuenta en Deriv`, `Las 5 reglas`, `Tu cuenta MT5`, `Dónde corre MetaTrader`, `Listo`],
        stepOf: `Paso {n} de 5`,
        back: `Atrás`,
        next: `Continuar`,
        toPanel: `Ir a mi panel`,
        exit: `Salir al panel`,
        steps: `Pasos`,
        missing: `Te falta: {step}`,
        missingCta: `Continuar`,
        failed: `No se pudo guardar. Inténtalo de nuevo.`,
        loading: `Cargando…`,
        deriv: {
            q: `¿Ya tienes cuenta en Deriv?`,
            no: `No, todavía no`,
            yes: `Sí, ya tengo`,
            openNew: `Abrir cuenta en Deriv`,
            newNote: `Se abre en una pestaña nueva. Regístrate con ese enlace y vuelve aquí.`,
            opened: `Ya la abrí`,
            accountLabel: `Tu número de cuenta de Deriv (opcional)`,
            accountHelp: `Lo ves en Deriv, arriba, junto a tu saldo. Si lo escribes, queda dentro del mensaje.`,
            paste: `Copia este mensaje y pégalo en el chat de Deriv:`,
            message: `Hola, quiero vincular mi cuenta al partner con código {code}. Mi número de cuenta es {account}. Autorizo el cambio.`,
            copy: `Copiar mensaje`,
            copied: `Mensaje copiado`,
            openChat: `Abrir chat de Deriv`,
            sent: `Ya lo envié`,
            pending: `Vinculación pendiente: Michael la confirma con Deriv y te avisamos aquí. Mientras tanto sigue con los demás pasos.`,
            confirmed: `Vinculación confirmada.`,
            doneNew: `Abriste tu cuenta con nuestro enlace.`,
            change: `Cambiar respuesta`
        },
        rules: {
            done: `Ya aceptaste las 5 reglas.`
        },
        mt5: {
            title: `Tu cuenta de MetaTrader 5`,
            sub: `MetaTrader 5 es la aplicación donde se ejecutan las operaciones. Usa una cuenta real de Deriv solo para el copy.`,
            login: `Número de cuenta MT5`,
            server: `Servidor`,
            help: `Los dos datos llegan en el correo de Deriv cuando creas tu cuenta MT5.`,
            code: `Tu código de 8 dígitos`,
            codeHelp: `Con este código el Copiador reconoce tu cuenta. No es una contraseña.`,
            copied: `Código copiado`,
            invalid: `Escribe el número de cuenta (solo dígitos) y el servidor.`,
            connected: `Cuenta {login} conectada.`,
            noPassword: `Aquí no se pide ninguna contraseña.`
        },
        hosting: {
            title: `¿Dónde va a quedar encendido tu MetaTrader?`,
            sub: `Para copiar, MetaTrader tiene que estar encendido todo el día. Elige una opción.`,
            recommended: `Recomendada`,
            chosen: `Elegida`,
            aTitle: `Alojamiento TradeCampus, sin costo`,
            aText: `Dejamos tu MetaTrader encendido en nuestro servidor. Michael necesita el acceso de esa cuenta (número, contraseña de operar y servidor); úsala solo para el copy.`,
            aSafe: `Entrégaselo a Michael por WhatsApp. Aquí no se escriben contraseñas.`,
            aChoose: `Elegir alojamiento TradeCampus`,
            aWhatsapp: `Enviar acceso a Michael por WhatsApp`,
            waMessage: `Hola Michael, quiero el alojamiento del copy. Mi cuenta es {login}, servidor {server}; te paso la clave por aquí`,
            aPending: `Solicitud de alojamiento pendiente. Cuando Michael lo instale, aquí dirá «Instalado».`,
            aInstalled: `Alojamiento instalado: tu MetaTrader ya está encendido en nuestro servidor.`,
            bTitle: `Mi propio VPS de MetaTrader (15 USD/mes, lo pagas tú)`,
            bText: `Un VPS es un computador en la nube que queda encendido por ti. Lo contratas dentro de MetaTrader y tú instalas el Copiador con esta guía.`,
            bChoose: `Elegir mi propio VPS`
        },
        done: {
            title: `Listo`,
            sub: `Ya hiciste tu parte. Así va cada cosa:`,
            waiting: `Tu panel mostrará las operaciones cuando tu cuenta se conecte y Michael confirme la vinculación en Deriv.`,
            hostVps: `VPS propio: sigue la guía de Instalación para dejar el Copiador encendido.`,
            rules: `Reglas aceptadas.`,
            account: `Cuenta MT5 {login} registrada.`
        },
        admin: {
            title: `Arranque del copy y alojamiento`,
            sub: `Personas en el paso a paso: solicitudes de alojamiento y de vinculación en Deriv. Las contraseñas llegan por WhatsApp, nunca aquí.`,
            empty: `Aún nadie ha empezado el paso a paso.`,
            pendingCount: `{n} alojamientos pendientes`,
            pendiente: `Alojamiento pendiente`,
            instalado: `Alojamiento instalado`,
            vps: `VPS propio`,
            none: `Sin elegir alojamiento`,
            markInstalled: `Marcar instalado`,
            markPending: `Volver a pendiente`,
            derivNew: `Deriv: cuenta nueva`,
            derivExisting: `Deriv: pidió vinculación`,
            derivNone: `Deriv: sin responder`,
            account: `Cuenta MT5`,
            derivAccount: `Cuenta Deriv`,
            code: `Código del Copiador`,
            saved: `Guardado`,
            noName: `Sin nombre`
        },
        photo: {
            label: `Foto del asistente (Michael)`,
            help: `Imagen cuadrada PNG, JPG o WebP de hasta 5 MB. Sale en el botón y en el chat de /copy y de la portada.`,
            saved: `Foto guardada`,
            failed: `No se pudo subir la foto`,
            remove: `Quitar foto`,
            current: `Foto actual`
        }
    },
    w = {
        menu: `Get started`,
        title: `Get your copy running`,
        sub: `Five short steps. Your progress saves itself.`,
        stepNames: [`Deriv account`, `The 5 rules`, `Your MT5 account`, `Where MetaTrader runs`, `Done`],
        stepOf: `Step {n} of 5`,
        back: `Back`,
        next: `Continue`,
        toPanel: `Go to my panel`,
        exit: `Exit to panel`,
        steps: `Steps`,
        missing: `Still to do: {step}`,
        missingCta: `Continue`,
        failed: `Could not save. Try again.`,
        loading: `Loading…`,
        deriv: {
            q: `Do you already have a Deriv account?`,
            no: `No, not yet`,
            yes: `Yes, I do`,
            openNew: `Open a Deriv account`,
            newNote: `It opens in a new tab. Sign up with that link and come back here.`,
            opened: `I opened it`,
            accountLabel: `Your Deriv account number (optional)`,
            accountHelp: `You see it in Deriv, at the top, next to your balance. If you type it, it goes into the message.`,
            paste: `Copy this message and paste it in Deriv’s chat:`,
            message: `Hello, I want to link my account to the partner with code {code}. My account number is {account}. I authorise the change.`,
            copy: `Copy message`,
            copied: `Message copied`,
            openChat: `Open Deriv chat`,
            sent: `I sent it`,
            pending: `Link pending: Michael confirms it with Deriv and we let you know here. Meanwhile, carry on with the other steps.`,
            confirmed: `Link confirmed.`,
            doneNew: `You opened your account with our link.`,
            change: `Change answer`
        },
        rules: {
            done: `You already accepted the 5 rules.`
        },
        mt5: {
            title: `Your MetaTrader 5 account`,
            sub: `MetaTrader 5 is the app where trades are executed. Use a real Deriv account only for the copy.`,
            login: `MT5 account number`,
            server: `Server`,
            help: `Both arrive in Deriv’s email when you create your MT5 account.`,
            code: `Your 8-digit code`,
            codeHelp: `With this code the Copier recognises your account. It is not a password.`,
            copied: `Code copied`,
            invalid: `Enter the account number (digits only) and the server.`,
            connected: `Account {login} connected.`,
            noPassword: `No password is asked for here.`
        },
        hosting: {
            title: `Where will your MetaTrader stay on?`,
            sub: `To copy, MetaTrader has to stay on all day. Choose one option.`,
            recommended: `Recommended`,
            chosen: `Chosen`,
            aTitle: `TradeCampus hosting, at no cost`,
            aText: `We keep your MetaTrader running on our server. Michael needs the access to that account (number, trading password and server); use it only for the copy.`,
            aSafe: `Hand it to Michael on WhatsApp. No passwords are typed here.`,
            aChoose: `Choose TradeCampus hosting`,
            aWhatsapp: `Send access to Michael on WhatsApp`,
            waMessage: `Hi Michael, I want the copy hosting. My account is {login}, server {server}; I will send you the password here`,
            aPending: `Hosting request pending. When Michael installs it, this will say “Installed”.`,
            aInstalled: `Hosting installed: your MetaTrader is already running on our server.`,
            bTitle: `My own MetaTrader VPS (USD 15/month, paid by you)`,
            bText: `A VPS is a computer in the cloud that stays on for you. You rent it inside MetaTrader and install the Copier yourself with this guide.`,
            bChoose: `Choose my own VPS`
        },
        done: {
            title: `Done`,
            sub: `You did your part. Here is where each thing stands:`,
            waiting: `Your panel will show trades once your account connects and Michael confirms the link in Deriv.`,
            hostVps: `Own VPS: follow the Installation guide to keep the Copier running.`,
            rules: `Rules accepted.`,
            account: `MT5 account {login} registered.`
        },
        admin: {
            title: `Copy start and hosting`,
            sub: `People in the step-by-step: hosting requests and Deriv link requests. Passwords arrive on WhatsApp, never here.`,
            empty: `Nobody has started the step-by-step yet.`,
            pendingCount: `{n} hostings pending`,
            pendiente: `Hosting pending`,
            instalado: `Hosting installed`,
            vps: `Own VPS`,
            none: `No hosting chosen`,
            markInstalled: `Mark installed`,
            markPending: `Back to pending`,
            derivNew: `Deriv: new account`,
            derivExisting: `Deriv: asked to link`,
            derivNone: `Deriv: no answer`,
            account: `MT5 account`,
            derivAccount: `Deriv account`,
            code: `Copier code`,
            saved: `Saved`,
            noName: `No name`
        },
        photo: {
            label: `Assistant photo (Michael)`,
            help: `Square PNG, JPG or WebP image up to 5 MB. Shown on the button and in the chat on /copy and the home page.`,
            saved: `Photo saved`,
            failed: `Could not upload the photo`,
            remove: `Remove photo`,
            current: `Current photo`
        }
    },
    T = {
        menu: `Começar`,
        title: `Deixe seu copy funcionando`,
        sub: `Cinco passos curtos. Seu progresso é salvo sozinho.`,
        stepNames: [`Conta na Deriv`, `As 5 regras`, `Sua conta MT5`, `Onde o MetaTrader roda`, `Pronto`],
        stepOf: `Passo {n} de 5`,
        back: `Voltar`,
        next: `Continuar`,
        toPanel: `Ir para meu painel`,
        exit: `Sair para o painel`,
        steps: `Passos`,
        missing: `Falta: {step}`,
        missingCta: `Continuar`,
        failed: `Não foi possível salvar. Tente de novo.`,
        loading: `Carregando…`,
        deriv: {
            q: `Você já tem conta na Deriv?`,
            no: `Não, ainda não`,
            yes: `Sim, já tenho`,
            openNew: `Abrir conta na Deriv`,
            newNote: `Abre em uma nova aba. Cadastre-se com esse link e volte aqui.`,
            opened: `Já abri`,
            accountLabel: `Seu número de conta da Deriv (opcional)`,
            accountHelp: `Você vê na Deriv, no topo, ao lado do saldo. Se escrever, ele entra na mensagem.`,
            paste: `Copie esta mensagem e cole no chat da Deriv:`,
            message: `Olá, quero vincular minha conta ao partner com código {code}. Meu número de conta é {account}. Autorizo a mudança.`,
            copy: `Copiar mensagem`,
            copied: `Mensagem copiada`,
            openChat: `Abrir chat da Deriv`,
            sent: `Já enviei`,
            pending: `Vinculação pendente: o Michael confirma com a Deriv e avisamos aqui. Enquanto isso, siga com os outros passos.`,
            confirmed: `Vinculação confirmada.`,
            doneNew: `Você abriu sua conta com nosso link.`,
            change: `Mudar resposta`
        },
        rules: {
            done: `Você já aceitou as 5 regras.`
        },
        mt5: {
            title: `Sua conta do MetaTrader 5`,
            sub: `O MetaTrader 5 é o aplicativo onde as operações são executadas. Use uma conta real da Deriv só para o copy.`,
            login: `Número da conta MT5`,
            server: `Servidor`,
            help: `Os dois dados chegam no e-mail da Deriv quando você cria sua conta MT5.`,
            code: `Seu código de 8 dígitos`,
            codeHelp: `Com este código o Copiador reconhece sua conta. Não é uma senha.`,
            copied: `Código copiado`,
            invalid: `Escreva o número da conta (só dígitos) e o servidor.`,
            connected: `Conta {login} conectada.`,
            noPassword: `Aqui não se pede nenhuma senha.`
        },
        hosting: {
            title: `Onde seu MetaTrader vai ficar ligado?`,
            sub: `Para copiar, o MetaTrader precisa ficar ligado o dia todo. Escolha uma opção.`,
            recommended: `Recomendada`,
            chosen: `Escolhida`,
            aTitle: `Hospedagem TradeCampus, sem custo`,
            aText: `Deixamos seu MetaTrader ligado em nosso servidor. O Michael precisa do acesso dessa conta (número, senha de operação e servidor); use-a só para o copy.`,
            aSafe: `Entregue ao Michael pelo WhatsApp. Aqui não se digitam senhas.`,
            aChoose: `Escolher hospedagem TradeCampus`,
            aWhatsapp: `Enviar acesso ao Michael pelo WhatsApp`,
            waMessage: `Olá Michael, quero a hospedagem do copy. Minha conta é {login}, servidor {server}; te passo a senha por aqui`,
            aPending: `Pedido de hospedagem pendente. Quando o Michael instalar, aqui vai dizer «Instalado».`,
            aInstalled: `Hospedagem instalada: seu MetaTrader já está ligado em nosso servidor.`,
            bTitle: `Meu próprio VPS do MetaTrader (15 USD/mês, pago por você)`,
            bText: `Um VPS é um computador na nuvem que fica ligado por você. Você contrata dentro do MetaTrader e instala o Copiador com este guia.`,
            bChoose: `Escolher meu próprio VPS`
        },
        done: {
            title: `Pronto`,
            sub: `Você fez sua parte. Veja como está cada coisa:`,
            waiting: `Seu painel vai mostrar as operações quando sua conta conectar e o Michael confirmar a vinculação na Deriv.`,
            hostVps: `VPS próprio: siga o guia de Instalação para deixar o Copiador ligado.`,
            rules: `Regras aceitas.`,
            account: `Conta MT5 {login} registrada.`
        },
        admin: {
            title: `Início do copy e hospedagem`,
            sub: `Pessoas no passo a passo: pedidos de hospedagem e de vinculação na Deriv. As senhas chegam pelo WhatsApp, nunca aqui.`,
            empty: `Ninguém começou o passo a passo ainda.`,
            pendingCount: `{n} hospedagens pendentes`,
            pendiente: `Hospedagem pendente`,
            instalado: `Hospedagem instalada`,
            vps: `VPS próprio`,
            none: `Sem hospedagem escolhida`,
            markInstalled: `Marcar instalado`,
            markPending: `Voltar a pendente`,
            derivNew: `Deriv: conta nova`,
            derivExisting: `Deriv: pediu vinculação`,
            derivNone: `Deriv: sem resposta`,
            account: `Conta MT5`,
            derivAccount: `Conta Deriv`,
            code: `Código do Copiador`,
            saved: `Salvo`,
            noName: `Sem nome`
        },
        photo: {
            label: `Foto do assistente (Michael)`,
            help: `Imagem quadrada PNG, JPG ou WebP de até 5 MB. Aparece no botão e no chat de /copy e da página inicial.`,
            saved: `Foto salva`,
            failed: `Não foi possível enviar a foto`,
            remove: `Remover foto`,
            current: `Foto atual`
        }
    },
    E = e => e === `en` ? w : e === `pt-BR` ? T : C;
export {
    y as a, b as c, m as i, _ as n, x as o, S as r, h as s, E as t
};