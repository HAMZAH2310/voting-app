const ADMIN_KEY = process.env.ADMIN_KEY || "MISSUA123";

export function requireAdmin(req, res, next){
    const key = req.headers["x-admin-key"];
    if(key !== ADMIN_KEY){
        return res.status(401).json({error: "Unauhtorized"});
    }
    next();
}