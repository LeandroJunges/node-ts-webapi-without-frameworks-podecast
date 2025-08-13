
import { repoPodCast } from "../repositories/podcast.repository"
import { iFilterPodCastResponse } from "../interfaces/filterPodcastResponse"
import { StatusCode } from "../utils/status-code"


export const serviceFilterEpisodes = async (podcastName: string | null): Promise<iFilterPodCastResponse> =>{

    let responseFormat: iFilterPodCastResponse = {
        statusCode: 0,
        body: []
    }

    const querystring = podcastName?.split("?p=")[1] || ""
    const data = await repoPodCast(querystring)

    if(data.length !== 0){
        responseFormat.statusCode = StatusCode.OK;
    }else{
        responseFormat.statusCode = StatusCode.NoContent;
    }
    responseFormat.body = data

    return responseFormat
}