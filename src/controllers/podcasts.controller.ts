import {IncomingMessage, ServerResponse} from 'http'
import { serviceListEpisodes } from '../services/listEpisodes.services';
import { serviceFilterEpisodes } from '../services/filterEpisode.services';
import { iFilterPodCastResponse } from '../interfaces/filterPodcastResponse';

export const getListEpisodes = async (req: IncomingMessage, res:ServerResponse)=>{

    const content = await serviceListEpisodes()

    res.writeHead(content.statusCode, {"Content-Type": "application/json"});
    res.write(JSON.stringify(content.body) )
    res.end()
}

export const getFilterEpisodes = async (req:IncomingMessage, res:ServerResponse) =>{
   

    const content: iFilterPodCastResponse  = await serviceFilterEpisodes(req.url as string)

    res.writeHead(content.statusCode, {"Content-Type": "application/json"});
    res.write(JSON.stringify(content.body))
    res.end()
}