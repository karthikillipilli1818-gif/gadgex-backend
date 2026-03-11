import { Injectable } from '@nestjs/common';

@Injectable()
export class AiInspectionService {

  analyzeImage(filename: string) {

    const issues: string[] = [];

    // simple AI simulation logic
    if (filename.includes("crack")) {
      issues.push("Screen crack detected");
    }

    if (filename.includes("scratch")) {
      issues.push("Scratches detected");
    }

    if (filename.includes("camera")) {
      issues.push("Camera damage detected");
    }

    return {
      issues,
      conditionScore: issues.length === 0 ? 90 : 60
    };
  }

}