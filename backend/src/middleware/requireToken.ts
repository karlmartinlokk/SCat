import { Request, Response, NextFunction } from "express"

const requireToken = (req: Request, res: Response, next: NextFunction) => {
    if (!req.session.tokens || req.session.tokens.expiresAt <= Date.now()) return res.status(401).send('Token expired')
    next()
}

export default requireToken