// 사용자 권한 검증 미들웨어
// (req: Request, res: Response, next: NextFunction) => {}
// req : 외부에서 들어온 정보가 담겨있는 박스
// res : 외부로 나갈 정보를 담을 박스
// next : 다음 기능(보통 컨트롤러)으로 넘겨줄 수 있는 메서드

// 이 middleware 파일에서 원하는 내용을 담기 위해 request 박스를 수정할 것임
// 그런데, Express에서 middleware를 만들려면 (req:Request, res, next) => {} 고정이라며?
// Request 타입(모양)을 수정해줄 필요가 있음 => 이럴 때 '상속'이 필요함

// 부모 인터페이스를 상속받은 자식 인터페이스는 부모의 자리를 대신할 수 있음

import { NextFunction, Request, Response } from "express";
import * as core from "express-serve-static-core";
import { User } from "../generated/prisma/client.ts";

// Request를 상속 시키기 위해 @types/express-serve-static-core 라는 보조 패키지를 devDependencies에 설치하고
// <> (제네릭)를 붙여줄 필요 있음
interface AuthRequest<
    p = core.ParamsDictionary,
    ResBody = any,
    ReqBody = any,
    ReqQuery = core.Query,
    Locals extends Record<string, any> = Record<string, any>
> extends Request<p, ResBody, ReqBody, ReqQuery, Locals> {
    user? : User;
}

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction) => {};
