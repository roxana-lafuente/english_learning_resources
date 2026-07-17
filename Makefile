.PHONY: be fe

be:
	cd backend && source .venv/bin/activate && uvicorn app.main:app --reload

fe:
	cd frontend && npm run dev
