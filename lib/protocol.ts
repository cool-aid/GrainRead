import type {
  AcquisitionPath,
  EngineStatus,
  ImageBoxMetrics,
  OcrResult,
  ViewportCropMapping,
} from './types';

export const CONTEXT_MENU_ID = 'grainread-select-text';
export const CAPTURE_REGION_COMMAND = 'capture-region';
export const OVERLAY_Z_INDEX = 2147483640;

export type GrainReadMessage =
  | { type: 'GRAINREAD_START_ANALYSIS'; requestId: number; srcUrl?: string; mediaType?: 'image' | 'video' }
  | { type: 'GRAINREAD_TOGGLE_ROI_MARQUEE'; requestId: number }
  | { type: 'GRAINREAD_POPUP_START_ROI' }
  | {
      type: 'GRAINREAD_ACQUIRED_DIRECT';
      requestId: number;
      dataUrl: string;
      naturalWidth: number;
      naturalHeight: number;
    }
  | {
      type: 'GRAINREAD_REQUEST_TAB_CAPTURE';
      requestId: number;
      metrics: ImageBoxMetrics;
      cropMapping: ViewportCropMapping;
    }
  | {
      type: 'GRAINREAD_OFFSCREEN_RUN_OCR';
      requestId: number;
      imageDataUrl: string;
      acquisitionPath: AcquisitionPath;
      naturalWidth: number;
      naturalHeight: number;
      cropMapping?: ViewportCropMapping;
    }
  | {
      type: 'GRAINREAD_ANALYSIS_RESULT';
      requestId: number;
      ok: true;
      acquisitionPath: AcquisitionPath;
      result: OcrResult;
    }
  | { type: 'GRAINREAD_ANALYSIS_RESULT'; requestId: number; ok: false; error: string }
  | { type: 'GRAINREAD_GET_ENGINE_STATUS' }
  | { type: 'GRAINREAD_OFFSCREEN_GET_STATUS' }
  | { type: 'GRAINREAD_SYNC_OCR_PACKS' }
  | { type: 'GRAINREAD_OFFSCREEN_SYNC_PACKS' };

export interface OffscreenOcrResponse {
  ok: boolean;
  result?: OcrResult;
  error?: string;
  status: EngineStatus;
}
