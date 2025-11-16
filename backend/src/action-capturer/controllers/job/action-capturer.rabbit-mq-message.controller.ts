import { Job } from "@prisma/client";
import { ActionCapturerController } from "../../action-capturer.controller.js";

export async function createJobRabbitMQ(this: ActionCapturerController, data: Job) {
  this.rabbitMQService.createdJob(data);
}

export async function jobEndRabbitMQ(this: ActionCapturerController, data: Job) {
  this.rabbitMQService.jobEnd({ elRefCode: data.elRefCode, jobCode: data.code });
}
