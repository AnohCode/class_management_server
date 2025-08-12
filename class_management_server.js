const express = require(`express`);

const app = express();

const PORT = 3000;

app.use(express.json());

let users = [
  {
    id: 1,
    firstName: `khristian`,
    lastName: `rodas`,
    section: `Bsit 4b`,
    status: `present`,
  },
  {
    id: 2,
    firstName: `christiana`,
    lastName: `de mesa`,
    section: `Bsit 2b`,
    status: `absent`,
  },
];

app.get(`/users`, (req, res) => {
  const { lastName, firstName, section, status } = req.body;
  const userIndex = users.findIndex(
    (user) => user.lastName === lastName && user.firstName === firstName
  );

  if (userIndex !== -1) {
    users[userIndex].status = status;
    console.log(`Updated attendance for ${lastName}${firstName}to:${status}`);
    res
      .status(200)
      .json({
        message: `Attendance for ${lastName}${firstName} has been updated to ${status}`,
      });
  } else {
    const newUser = {
      id: users.length + 1,
      lastName,
      firstName,
      section,
      status,
    };

    users.push(newUser);
    console /
      log(`New user added: ${lastName} ${firstName} with status: ${status} `);
    res
      .status(201)
      .json({
        message: `New student ${lastName}${firstName} has been added with ${status}`,
      });
  }
});

app.get(`/`, (req, res) => {
  res.send(`Server is up and running!`);
});

app.get(`/users`, (req, res) => {
  res.status(200).json(users);
});
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
