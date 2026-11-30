import type { CaseStudy } from './types';
import { nutu } from './nutu';
import { palazzo } from './palazzo';
import { nuvem } from './nuvem';
import { eltoroloco } from './eltoroloco';
import { tend } from './tend';
import { thisPortfolio } from './this-portfolio';
import { nutuFeatureVideos } from './nutu-feature-videos';

export const caseStudies: Record<string, CaseStudy> = {
  nutu,
  'palazzo-salon': palazzo,
  nuvem,
  'el-toro-loco': eltoroloco,
  tend,
  'this-portfolio': thisPortfolio,
  'nutu-feature-videos': nutuFeatureVideos,
};
