import { expect, APIRequestContext } from "@playwright/test"

import { Cadastro } from "../fixtures/task.serverest"

export async function PostCadastra(request: APIRequestContext, inputCadastro: Cadastro) {
    const NewUser = await request.post('https://serverest.dev/usuarios/', {data: inputCadastro})
    expect(NewUser.ok()).toBeTruthy
}

