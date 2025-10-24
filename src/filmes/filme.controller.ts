import { Controller, Get, Param, Post } from "@nestjs/common";
import { FilmeService } from "./filme.service";

@Controller("/filmes")
export class FilmeController{

    constructor(private readonly filmeService: FilmeService){
        
    }

    @Get()
    getFilmesRecentes(): any{

    }

    @Get()
    getFilmesPopulares(): any{

    }

    @Get("/:id")
    getFilmes(@Param() id: any): any{

    }
}