
fetch('http://localhost:5000/projects')
.then(r=>r.json())
.then(data=>{
 document.getElementById('projects').innerHTML =
 data.map(p=>`<div><h3>${p.title}</h3><p>${p.description}</p></div>`).join('');
});
