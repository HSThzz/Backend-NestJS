import { Controller, Get, Post } from "@nestjs/common";

@Controller("/usuario")
export class UsuarioController{
    
    @Get()
    getUsuario(): any{

    }
    @Post()
    postUsuario(): void{
        
    }

}