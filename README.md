# Operations-Maintenance-Management
Responsable sa service requests, maintenance, at work orders. - Submit service requests - Create maintenance work orders - Assign tasks to personnel - Update task and repair status - Record completed work
## Source code

- Backend: Laravel in `laravel/`, Node.js API in `node-api/`, and PHP pages in `src/`.
- Frontend: React application in `react-ui/`.
- Container setup: `docker-compose.yml`.

## Local configuration

Copy `.env.example` to `.env` and set a strong local `MYSQL_ROOT_PASSWORD`. Do not commit `.env` or other credentials. Laravel also needs its own local environment file; start from `laravel/.env.example` and configure it for your environment.