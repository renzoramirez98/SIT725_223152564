# SIT725 4.2P: Locate a Socket

Locate a Socket is an Express and Materialize web application that displays sample electric vehicle (EV) charging locations. This version extends the 3.2P prototype by connecting the application to MongoDB Atlas using Mongoose.

The application retrieves charging station records from a MongoDB database through an Express API. Users can view charging stations, filter them by connector type and open a details view for each station.

All charging station records are illustrative sample data, not verified charging locations.

## Requirements

- Node.js 18 or newer
- npm
- A MongoDB Atlas account and database
- An internet connection to connect to MongoDB Atlas and load Materialize from its CDN

## Project setup

Clone or download the repository and open the `4.2P` directory in a terminal.

Install the project dependencies:

```powershell
cd C:\Users\Admin\SIT725_223152564\4.2P
npm install
```

Create a `.env` file in the project root and add your MongoDB Atlas connection string:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
```

Replace the placeholder with your own connection string. Do not commit the `.env` file or share its credentials.

## Database setup

The application uses MongoDB Atlas to store charging station records.

The Mongoose model is defined in `models/Charger.js`. It describes the structure of each charging station, including its ID, title, area, connector type, charging power, image and description.

To insert the sample charging station records into MongoDB, run:

```powershell
node seed.js
```

The seed script connects to MongoDB Atlas, clears existing records in the `chargers` collection and inserts the three sample records from the local data file.

**Note:** Running the seed script again replaces the existing records in that collection with the sample data.

## Run locally

Start the Express application:

```powershell
npm start
```

Open the application in your browser:

[http://localhost:3000](http://localhost:3000)

The API endpoints are:

- `/api/chargers` - retrieves charging station records from MongoDB.
- `/api/health` - checks whether the Express application is responding.

To test the database connection separately, run:

```powershell
node test-db.js
```

## Demonstrate Task 4.2P

1. Open the application and confirm that the three sample charging station cards appear.
2. Filter the charging stations by connector type, such as `CCS2`.
3. Select a charging station to open its details view.
4. Open `/api/chargers` and confirm that the API returns the charging station records stored in MongoDB Atlas.
5. Open MongoDB Atlas and confirm that the `sit725` database contains the `chargers` collection and its three documents.
6. Confirm that the Express application starts successfully after connecting to MongoDB Atlas.

## Files

- `server.js`: configures Express, connects to MongoDB Atlas and provides the API endpoints.
- `models/Charger.js`: defines the Mongoose schema for charging station records.
- `data/chargers.js`: contains the three sample charging station records.
- `seed.js`: inserts the sample records into MongoDB Atlas.
- `test-db.js`: tests the MongoDB Atlas connection.
- `.env`: stores the MongoDB connection string locally.
- `public/index.html`: contains the application page.
- `public/js/scripts.js`: retrieves charging station data and creates the filterable cards and details views.
- `public/css/styles.css`: contains the application's custom styling.
- `public/images/`: contains the local SVG illustrations.

## Push to GitHub

Run these commands from the root of the existing repository:

```powershell
cd C:\Users\Admin\SIT725_223152564
git add 4.2P
git commit -m "Complete SIT725 Task 4.2P MongoDB integration"
git push origin main
```

Check that `.env` is ignored by Git before committing. MongoDB credentials must not be uploaded to GitHub.

Repository: https://github.com/renzoramirez98/SIT725_223152564

## Limitations

The application uses illustrative charging station data. It does not connect to live charging station services, provide verified charger availability, track user locations or process payments.