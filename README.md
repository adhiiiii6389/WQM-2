# WQM-2

Simple Todo project with:
- Spring Boot backend in `WQM_2`
- Angular frontend in `frontend`

## Backend (Spring Boot)

Location: `WQM_2`

1. Import `WQM_2` into Spring Boot Tool Suite (or run in terminal).
2. Ensure MySQL is running and database `quality_db` exists.
3. Run the backend:

```bash
cd WQM_2
./mvnw spring-boot:run
```

Backend runs on `http://localhost:8081`.

Todo API:
- `GET /api/todos`
- `POST /api/todos`
- `PUT /api/todos/{id}`
- `DELETE /api/todos/{id}`

Example create body:

```json
{
	"title": "Learn Spring + Angular",
	"completed": false
}
```

## Frontend (Angular)

Location: `frontend`

```bash
cd frontend
npm install
npm start
```

Frontend runs on `http://localhost:4200` and proxies `/api` calls to `http://localhost:8081`.

## Notes

- Existing backend files/settings were kept; only additions were made.
- Tests use H2 in `src/test/resources/application.properties` so `./mvnw test` works without a running MySQL server.