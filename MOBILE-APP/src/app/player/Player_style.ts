// src/app/player/style.ts
import { StyleSheet } from 'react-native';

import { COLORS } from '../../themes/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scrollContent: {
    paddingBottom: 32,
  },

  // ── Header ─────────────────────────────
  headerBar: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 12,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  backButtonText: {
    color: COLORS.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },

  // ── Video ──────────────────────────────
  videoWrap: {
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  videoFrame: {
    width: '100%',
    maxWidth: 1100,
    aspectRatio: 16 / 9,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#000',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  video: {
    flex: 1,
  },
  noVideo: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noVideoIcon: {
    fontSize: 48,
    opacity: 0.5,
    marginBottom: 10,
  },
  noVideoText: {
    color: COLORS.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },

  // ── Info ───────────────────────────────
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 20,
    maxWidth: 1100,
    width: '100%',
    alignSelf: 'center',
  },
  titleBlock: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.3,
    marginBottom: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  genreBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  genreIcon: {
    fontSize: 13,
    marginRight: 6,
  },
  genreLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
    letterSpacing: 0.3,
  },
  year: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 184, 77, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 184, 77, 0.28)',
  },
  ratingStar: {
    color: COLORS.star,
    fontSize: 15,
    marginRight: 5,
  },
  ratingValue: {
    color: COLORS.star,
    fontSize: 16,
    fontWeight: '800',
  },

  // ── Not found ──────────────────────────
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  notFoundIcon: {
    fontSize: 64,
    marginBottom: 16,
    opacity: 0.5,
  },
  notFoundTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  notFoundHint: {
    color: COLORS.textSecondary,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
  },
  notFoundButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
  },
  notFoundButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
  },
});