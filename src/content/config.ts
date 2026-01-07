/*
    --------------------------------------------------
    ----------  /devtalles.antonydev.tech/  ----------
    ----------  /01-curso-astro/  --------------------
    ----------  /03-blog/  ---------------------------
    ----------  /src/contents/  ----------------------
    ----------  /config.ts  --------------------------
    --------------------------------------------------
*/


import { defineCollection, z } from "astro:content";


const blogCollection =defineCollection({

    type: 'content',
    
    schema: z.object({
        
        //order: z.number(),
        title: z.string(),
        description: z.string(),
        date: z.date(),
        image: z.string(),

        //  -----  relación  -----
        author: z.string(),

        //  -----  relación  -----
        tags: z.array(z.string()),

    })

});


export const collections = {
    'blog': blogCollection,
};
