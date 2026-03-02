include .env
.PHONY: all

SHELL=bash
NODE_IMAGE=node:$(NODE_IMAGE_VERSION)
NODE_CONTAINER_WORKDIR=/home/node/app
CONTAINER_USER=node
DOCKER_RUN_NODE=docker run -it \
	--rm \
	-v ${PWD}:$(NODE_CONTAINER_WORKDIR) \
	-w="$(NODE_CONTAINER_WORKDIR)" \
	-u "$(CONTAINER_USER)"

all: help

help: ## Display this help screen.
	@grep -h -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-30s\033[0m %s\n", $$1, $$2}'

NPM_PORT=3000
npm: ## Up nodejs container.
	$(DOCKER_RUN_NODE) \
  -p $(NPM_PORT):5173 \
	$(NODE_IMAGE) \
	$(SHELL)

DEV_PORT=3000
dev: ## Up project in dev mode
	$(DOCKER_RUN_NODE) \
  -p $(DEV_PORT):5173 \
	$(NODE_IMAGE) \
	$(SHELL) -c "cd app && yarn install && yarn dev -- --host"


init: ## Run yarn install
	$(DOCKER_RUN_NODE) \
	$(NODE_IMAGE) \
	$(SHELL) -c "cd app && yarn install"

format: ## Run Prettier
	$(DOCKER_RUN_NODE) \
	$(NODE_IMAGE) \
	$(SHELL) -c "cd app && yarn format"

