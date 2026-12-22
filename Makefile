.PHONY: help install tools skills mcp check upstream-diff

help: ## List the commands
	@grep -E '^[a-z-]+:.*##' Makefile | sed 's/:.*## /\t/' | expand -t 16

install: ## Install everything
	./install.sh

tools: ## Install the CLI tools
	./install.sh tools

skills: ## Link the skills
	./install.sh skills

mcp: ## Register the MCP servers
	./install.sh mcp

check: ## Check skills, mcp.json and upstream.tsv
	node scripts/check.ts

upstream-diff: ## Upstream changes since import
	node scripts/upstream-diff.ts $(SKILL)
