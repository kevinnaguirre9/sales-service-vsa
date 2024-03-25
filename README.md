# Sales Service

The Sales service is part of a fictional Retail Domain.

Key features provided by this service include:
* Vertical Slice Architecture
* Transactional Outbox Pattern

**Disclaimer**: this is NOT the FBR Sales Domain core service, it is just a template for getting started with a new service development using coupling and cohesion principles as a guide.

For getting more information about what we're planning to do, please check the [Roadmap](https://docs.google.com/document/d/1oEFdPIoPDYl-x19GxQNDUZDAOjKG7sbj6GiNvnTp7vA/edit?usp=sharing).

## Getting started

Get the Node server up and running:

    npm install
    npm run dev

### Running the migrations

    npx sequelize-cli db:migrate

### Running the seeders

    npx sequelize-cli db:seed:all

## Project status
As new features are added, we will update the project status here.