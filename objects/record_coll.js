const recordCollection = {
  2548: {
    albumTitle: 'Slippery When Wet',
    artist: 'Bon Jovi',
    tracks: ['Let It Rock', 'You Give Love a Bad Name']
  },
  2468: {
    albumTitle: '1999',
    artist: 'Prince',
    tracks: ['1999', 'Little Red Corvette']
  },
  1245: {
    artist: 'Robert Palmer',
    tracks: []
  },
  5439: {
    albumTitle: 'ABBA Gold'
  }
};

//The album doesn't have a tracks property, create an empty array and add value to it.
// prop == tracks -> add value to the end of the album's existing tracks array.
function updateRecords(records, id, prop, value){
    if (value == ""){
        delete records[id][prop]
    }else {
        if (prop == "tracks" && records[id]["tracks"] == undefined){
            let newTracks = [];

            newTracks.push(value);
            records[id]["tracks"] = newTracks;
        }else if(prop == "tracks"){
            records[id]["tracks"].push(value);
        }else{
            records[id][prop] = value;
        }
    }

    return records
}

console.log(updateRecords(recordCollection, 5439, "artist", "ABBA")) //artist should be ABBA


