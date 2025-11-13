export interface Response<T> {
    code: number
    data: T
    message: string | undefined
}

export interface UserSchema {
    id: number
    created_at: string
    updated_at: string
}

export interface LoginSchema {
    token: string
}