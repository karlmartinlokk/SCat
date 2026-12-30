import { Request, Response, NextFunction } from "express"

const requireUser = (req: Request, res: Response, next: NextFunction) => {
    if (!req.session.user) return res.status(401).send('Not logged in')
    next()
}
export default requireUser