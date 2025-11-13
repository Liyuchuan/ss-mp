import { get } from "./api";
import { Response, UserSchema } from "./schema";

export function userInfo(): Promise<Response<UserSchema>> {
    return get("/user/info")
}