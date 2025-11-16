import { ApiService } from "../../api/api.service.js";
import {
  CustomCreateUpdateDeleteJobJobContactInput,
  CustomJobInput,
} from "../../graphql-definition.js";

export const createOneJobValidation = (jobInputData: CustomJobInput) => {
  const { JobFees, Contacts } = jobInputData;

  if (!JobFees?.some((v) => v.billingStage === 1)) {
    throw new Error("First Proposed Fee Not Found");
  }

  if (!Contacts?.some((v) => v.isBillingContact)) {
    throw new Error("Billing Contact Not Found");
  }

  if (!Contacts?.some((v) => v.isMainContact)) {
    throw new Error("Main Contact Not Found");
  }
};

export const isUserExist = async (userEmail: string, apiService: ApiService) => {
  const { findUniqueUser } = await apiService.getUser({ where: { email: userEmail } });
  if (!findUniqueUser) throw new Error(`${userEmail} not found`);
};

export const checkBillingContactIsChanged = (
  Contacts: CustomCreateUpdateDeleteJobJobContactInput,
) => {
  if (!Contacts) {
    return false;
  }

  if (Contacts.create) {
    const result = Contacts.create.some((v) => v.isMainContact);
    if (result) {
      return true;
    }
  }
  if (Contacts.update) {
    const result = Contacts.update.some((v) => v.data.isMainContact);
    if (result) {
      return true;
    }
  }
  return false;
};
