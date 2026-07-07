const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hiii from jenkins, added webhook, we are from 18 May Devops batch this is the code i am goint to change it to use in the webhook new changes adeed');
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
