"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class OrganisationService {
    async getOrganisationInfo() {
        return {
            name: "Amdox ERP",
            modules: [
                "HR",
                "Finance",
                "Supply Chain",
            ],
        };
    }
}
exports.default = new OrganisationService();
