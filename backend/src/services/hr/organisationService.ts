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

export default new OrganisationService();