const json = await ( await fetch( "/api/notes/1" ) ).json()

console.log( json )
