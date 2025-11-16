import { Injectable } from "@nestjs/common";
import PQueue from "p-queue";
import { TaskInfo } from "./pqueue.interface.js";

@Injectable()
export abstract class PqueueService {
  pqueue: PQueue;

  constructor({ concurrency, timeout }) {
    this.pqueue = new PQueue({ concurrency, timeout });
  }

  async addPQueueTask({ pqueueTasks, priority }: TaskInfo) {
    return this.pqueue.addAll(pqueueTasks, { priority });
  }
}
