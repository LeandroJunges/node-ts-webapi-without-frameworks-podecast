import fs from 'fs';
import path from 'path';
import { iPodcast } from '../interfaces/podecast';



const pathData = path.join(__dirname, "../repositories/podcasts.json");

export const repoPodCast = async (podecast?: string):Promise<iPodcast[]>  =>{
    const rawData = fs.readFileSync(pathData, 'utf-8')

    let jsonFile = JSON.parse(rawData)

    if(podecast){
        jsonFile = jsonFile.filter((p:iPodcast)=> p.podecastName === podecast)
    }

    return jsonFile
}