
## Project Description

This project is a React-based Plant Shop application. The frontend is connected to a backend using `fetch()` requests.

The application allows users to view plants, add new plants, mark plants as sold out, and search for plants by name.

## Features

 Display all plants when the application loads.
 Fetch plant data from the backend using `useEffect()`.
 Add a new plant using a form and `onSubmit`.
 Send new plant data to the backend using a `POST` request.
  Mark plants as sold out using React state.
  Search and filter plants by name.
  Display plant information using reusable React components.



## Components

### App.jsx

The main component of the application.

It is responsible for:

* Fetching plants from the backend.
* Managing plant state.
* Managing the search state.
* Managing sold-out plants.
* Adding new plants.
* Filtering plants.

### PlantCard.jsx

Displays an individual plant including:

* Plant image
* Plant name
* Plant price
* Sold-out status
* Sold-out button

### NewPlantForm.jsx

Contains the form used to add a new plant.

The form collects:

* Plant name
* Price
* Image URL

### Search.jsx

Provides the search input that allows users to search for plants by name.

## Backend

The application uses JSON Server as a simple backend.

The plant data is stored in:

```text
db.json
```

The main API endpoint is:

```text
http://localhost:3000/plants
```

### GET Request

The application uses a `GET` request to retrieve all plants when the page loads.

### POST Request

The application uses a `POST` request when a user submits the new plant form.


