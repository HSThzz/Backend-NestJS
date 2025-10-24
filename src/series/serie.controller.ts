import { Controller, Get } from "@nestjs/common";

@Controller("/series")
export class SerieController{

    @Get()
    getSeriesPopulares(): any{

    }
    @Get()
    getSeriesRecentes(): any{
        
    }
    @Get()
    getSeries(): any{
        
    }
}