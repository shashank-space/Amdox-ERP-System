import Keycloak from "keycloak-connect";

class KeycloakService {
  private keycloak;

  constructor() {
    this.keycloak =
      new Keycloak({});
  }

  getInstance() {
    return this.keycloak;
  }
}

export default new KeycloakService();