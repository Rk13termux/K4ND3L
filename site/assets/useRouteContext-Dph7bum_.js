import {
    t as e
} from "./useMatch-cay1MgwA.js";

function t(t) {
    return e({
        ...t,
        select: e => t.select ? t.select(e.context) : e.context
    })
}
export {
    t
};