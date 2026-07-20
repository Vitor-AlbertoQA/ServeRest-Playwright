
import { Page, expect } from '@playwright/test'
import { Cadastro, login } from '../../../fixtures/task.serverest'
import { PostCadastra } from '../../helpers'

export class inputPage {
    readonly page: Page

    constructor(page: Page) {
        this.page = page
    }
    async goserve() {
        await this.page.goto('https://front.serverest.dev/cadastrarusuarios')
    }

    async goLO() {
        await this.page.goto('https://front.serverest.dev/login')
    }

    async go() {
        await this.page.goto('https://front.serverest.dev/cadastrarusuarios')
    }
    async create(inputCadastro: Cadastro) {
        const inputdatatname = this.page.locator('input[placeholder="Digite seu nome"]')
        await inputdatatname.fill(inputCadastro.nome)

        const inputdataemail = this.page.locator('input[placeholder="Digite seu email"]')
        await inputdataemail.fill(inputCadastro.email)

        const inputdatapassword = this.page.locator('input[placeholder="Digite sua senha"]')
        await inputdatapassword.fill(inputCadastro.password)
        await this.page.click('input#administrador.form-check-input')
        await this.page.click('css=button >> text= Cadastrar')
    }

    async login
        (inputLogin: login) {

        const inputdataemail = this.page.locator('input[placeholder="Digite seu email"]')
        await inputdataemail.fill(inputLogin.email)
        const inputdatapassword = this.page.locator('input[placeholder="Digite sua senha"]')
        await inputdatapassword.fill(inputLogin.password)
        await this.page.click('css=button >> text= Entrar')

    }

    async verificar(message: string) {

        const target = this.page.locator('.alert')
        await expect(target).toContainText(message)

    }
    
}