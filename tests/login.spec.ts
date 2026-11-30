import { test, expect, TestInfo } from '@playwright/test';
import { LoginPage } from '../pages/login_page';
import { HomePage } from '../pages/home_page';
import { KathflixApi, ADMIN } from '../api_helper/kathflix_api';

const SENHA_USUARIO = 'senha123';
const CENARIOS_COM_USUARIO = ['Login com sucesso']

let loginPage: LoginPage;
let homePage: HomePage;
const api = new KathflixApi();
let prefixo:string;
let createUser:string;

function precisaDeUsuario(testInfo: TestInfo): boolean{
    return CENARIOS_COM_USUARIO.some((nome)=>
        testInfo.title.includes(nome)
    )
}

test.beforeEach(async ({page}, testInfo)=>{
    loginPage = new LoginPage(page);
    homePage = new HomePage(page)

    if(precisaDeUsuario(testInfo)){
        prefixo = `autologin-${Date.now()}-${testInfo.workerIndex}-`
        createUser = await api.createUser(prefixo, SENHA_USUARIO)
    }

    await loginPage.acessarSite()
})

test('Login com sucesso', async({page})=>{
    //ACT
    await loginPage.login(createUser, SENHA_USUARIO)
    //ASSERT
    await expect(page).toHaveURL(/home.html/)
    await expect(homePage.username).toHaveText('Usuario automacao')
})