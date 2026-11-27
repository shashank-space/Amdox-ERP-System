import { Request, Response } from "express";
import organisationService from "../../services/hr/organisationService";

export const getOrganisation = async (
  req: Request,
  res: Response
) => {
  const organisation =
    await organisationService.getOrganisationInfo();

  res.status(200).json({
    success: true,
    data: organisation,
  });
};