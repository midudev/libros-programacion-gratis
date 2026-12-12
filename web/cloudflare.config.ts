import { defineConfig } from "cf/config";

export default defineConfig({
	accountId: "599228840df452ef6b4df93a2b67c0ee",
	worker: {
		name: "libros-programacion-gratis",
		compatibilityDate: "2025-04-01",
		observability: {
			logs: {
				enabled: false,
			},
			traces: {
				enabled: false,
			},
		},
	},
});
