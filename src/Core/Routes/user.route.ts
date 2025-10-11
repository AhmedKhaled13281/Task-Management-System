import { Router } from "express";
import { signupController  , singinController} from "../Controllers/user.controller.js";
import { handleReqRes } from "../../Utilities/handleReqRes.js";

const router : Router = Router()

router.post('/signup' , handleReqRes(signupController))

router.post('/signin' , handleReqRes(singinController))

export default router;