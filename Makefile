.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1737 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1737 demo
grafico:
	./bin/ara1737 grafico > assets/grafico.svg
serve:
	./bin/ara1737 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1737 grafico > /tmp/ara1737-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1737-grafico-check.svg
	./bin/ara1737 demo > /dev/null
	./bin/ara1737 round exemplo/volta.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
