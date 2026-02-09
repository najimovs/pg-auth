import express from "express"
import cors from "cors"
import { query } from "./src/library/db.js"

const app = express()

app.use( cors() )

app.get( "/", ( req, res ) => res.send( { ok: true } ) ) 

app.get( "/notes/:id", async ( req, res ) => {

	const { id } = req.params

	res.send( await query( `select * from notes where id = $1`, id ) )
} ) 

app.listen( 3_000, () => console.info( 3_000 ) )
