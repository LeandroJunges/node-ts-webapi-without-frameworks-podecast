import  * as http  from 'http';
import {getFilterEpisodes, getListEpisodes} from "./controllers/podcasts.controller"
import { Routes } from './routes/route';
import { HttpMethods } from './utils/http-methods';



export const app = async (req:http.IncomingMessage, res:http.ServerResponse)=>{
    //querystring
    // http://localhost:3334/episode?p=flow

    const baseUrl = req.url?.split("?")[0];
    
    
    // listar podecasts
    if(req.method === HttpMethods.GET && baseUrl === Routes.LIST){
        await getListEpisodes(req, res)
    }

    if(req.method === HttpMethods.GET && baseUrl === Routes.EPISODE){
        await getFilterEpisodes(req, res)
    }
}