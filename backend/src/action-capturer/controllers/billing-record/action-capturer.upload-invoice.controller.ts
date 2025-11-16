import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function uploadInvoiceToAccountFolder(
  this: ActionCapturerController,
  invoicePdfFileId: string,
) {
  const invoicePdfFile = await this.prismaService.file.findUnique({
    where: { id: invoicePdfFileId },
  });

  if (!invoicePdfFile) {
    throw new Error(`Invoice pdf file not found with id: ${invoicePdfFileId}`);
  }

  try {
    await this.invoiceService.uploadFileToAccountFolder({
      localFilePath: invoicePdfFile.path,
    });
    return true;
  } catch (error) {
    throw new Error(`Failed to upload invoice to account folder: ${(error as Error).message}`);
  }
}
