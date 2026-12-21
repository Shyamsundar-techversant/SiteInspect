import { StyleSheet } from 'react-native';
import { theme } from '../../theme/theme';

export default StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
    padding: theme.spacing.md,
  },
  title: {
    color: theme.colors.text,
    fontSize: 24,
    fontWeight: '800',
    marginTop: theme.spacing.md,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    marginTop: 5,
  },
  profileCard: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    marginTop: theme.spacing.lg,
    padding: theme.spacing.lg,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: theme.colors.avatarBackground,
    borderRadius: 32,
    height: 64,
    justifyContent: 'center',
    width: 64,
  },
  avatarText: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.lg,
    fontWeight: '800',
  },
  name: {
    color: theme.colors.text,
    fontSize: theme.fontSize.lg,
    fontWeight: '800',
    marginTop: theme.spacing.md,
  },
  username: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.sm,
    marginTop: 5,
  },
  email: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing.sm,
  },
  logout: {
    alignItems: 'center',
    borderColor: theme.colors.error,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    height: 48,
    justifyContent: 'center',
    marginTop: theme.spacing.lg,
  },
  logoutText: {
    color: theme.colors.error,
    fontSize: theme.fontSize.sm,
    fontWeight: '800',
  },
  disabled: { opacity: 0.5 },
});
