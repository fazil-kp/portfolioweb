import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { PortfolioConst } from '../constants/constants';
import { SoundHelper } from '../helpers/soundHelper';
import { preloadBatch } from '../services/imageCacheService';

export interface PortfolioState {
  webViewsMounted: boolean;
  selectedDetailSection: string;
  certificatePage: number;
  selectedPhotoIcon: string;
  photoIndex: number;
  isPhotoHovering: boolean;
  isDownloadingResume: boolean;
  selectedFlutterTipIndex: number;
  selectedPreviewIndex: number;
  likedPostIds: string[];
}

const initialState: PortfolioState = {
  webViewsMounted: true,
  selectedDetailSection: 'Experience',
  certificatePage: 0,
  selectedPhotoIcon: '/assets/icons/photo.png',
  photoIndex: 0,
  isPhotoHovering: false,
  isDownloadingResume: false,
  selectedFlutterTipIndex: 0,
  selectedPreviewIndex: 0,
  likedPostIds: [],
};

export const downloadResumeThunk = createAsyncThunk(
  'portfolio/downloadResume',
  async (_, { getState }) => {
    const state = getState() as { portfolio: PortfolioState };
    if (state.portfolio.isDownloadingResume) return false;

    SoundHelper.play('sounds/tap2.mp3');
    const url = `https://drive.google.com/uc?export=download&id=${PortfolioConst.resumeFileId}`;
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.setAttribute('download', 'resume.pdf');
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    await new Promise<void>((resolve) => setTimeout(resolve, 2000));
    return true;
  }
);

export const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState,
  reducers: {
    setWebViewsMounted(state, action: PayloadAction<boolean>) {
      state.webViewsMounted = action.payload;
    },
    setSelectedDetailSection(state, action: PayloadAction<string>) {
      state.selectedDetailSection = action.payload;
    },
    setCertificatePage(state, action: PayloadAction<number>) {
      state.certificatePage = action.payload;
    },
    selectPhotoCategory(
      state,
      action: PayloadAction<{ iconAsset: string; categoryImages: string[] }>
    ) {
      const { iconAsset, categoryImages } = action.payload;
      if (state.selectedPhotoIcon === iconAsset) return;
      SoundHelper.play('sounds/tap2.mp3');
      state.selectedPhotoIcon = iconAsset;
      state.photoIndex = 0;
      void preloadBatch(categoryImages);
    },
    setPhotoIndex(state, action: PayloadAction<number>) {
      state.photoIndex = action.payload;
    },
    setPhotoHovering(state, action: PayloadAction<boolean>) {
      state.isPhotoHovering = action.payload;
    },
    setSelectedFlutterTipIndex(state, action: PayloadAction<number>) {
      state.selectedFlutterTipIndex = action.payload;
    },
    setSelectedPreviewIndex(state, action: PayloadAction<number>) {
      state.selectedPreviewIndex = action.payload;
    },
    toggleLike(state, action: PayloadAction<string>) {
      SoundHelper.play('sounds/tap2.mp3');
      const id = action.payload;
      const idx = state.likedPostIds.indexOf(id);
      if (idx >= 0) {
        state.likedPostIds.splice(idx, 1);
      } else {
        state.likedPostIds.push(id);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(downloadResumeThunk.pending, (state) => {
        state.isDownloadingResume = true;
      })
      .addCase(downloadResumeThunk.fulfilled, (state) => {
        state.isDownloadingResume = false;
      })
      .addCase(downloadResumeThunk.rejected, (state) => {
        state.isDownloadingResume = false;
      });
  },
});

export const {
  setWebViewsMounted,
  setSelectedDetailSection,
  setCertificatePage,
  selectPhotoCategory,
  setPhotoIndex,
  setPhotoHovering,
  setSelectedFlutterTipIndex,
  setSelectedPreviewIndex,
  toggleLike,
} = portfolioSlice.actions;

export default portfolioSlice.reducer;
