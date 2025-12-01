fetch(
    'http://localhost:3001/update',
    {
        method: 'post',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwiaWF0IjoxNzYyNzY1ODYwLCJleHAiOjE3NjI3Njk0NjB9.bwyGNkHAg7rMg2vFJnulqktgGlaneJrpTr4Adpxqx9s"
        },
        body: JSON.stringify({ address: "Changed Address" })
    }).then(res => res.json()).then(data => { console.log(data) }).catch(err => { console.log(err) })