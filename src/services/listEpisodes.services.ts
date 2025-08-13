import { iFilterPodCastResponse } from "../interfaces/filterPodcastResponse";
import { repoPodCast } from "../repositories/podcast.repository"
import { StatusCode } from "../utils/status-code";


export const serviceListEpisodes = async ()=>{

    
    const data = await repoPodCast();
    let responseFormat: iFilterPodCastResponse = {
            statusCode: data.length !== 0 ? StatusCode.OK : StatusCode.NoContent ,
            body:  data
        }


    return responseFormat

}