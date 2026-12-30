'use client';

import { Box, Container, Link, Typography } from '@mui/material';
import { AppLink } from '@/components/app-link';
import { routes } from '@/constants/routes.ts';
import { useCurrentYear } from '@/utils/use-current-year.ts';

// The footer copy stays in English (per the user's choice).
const FOOTER_VIBE = 'Designed by CHT, coded with AI.';
const CONTACT_EMAIL = 'chtam106@gmail.com';
const CONTACT_HREF = `mailto:${CONTACT_EMAIL}?subject=Nihongoes`;

/** The foot of every page. Its year is the reader's, so it changes at New Year without a new build. */
export function Footer() {
  const year = useCurrentYear();

  return (
    <Box
      className="no-print"
      component="footer"
      sx={{
        mt: 'auto',
        py: 3,
        px: 2,
        textAlign: 'center',
        boxShadow: '0 -1px 2px rgba(0, 0, 0, 0.035), 0 -2px 8px rgba(0, 0, 0, 0.025)'
      }}
    >
      <Container maxWidth="md" disableGutters>
        <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
          {FOOTER_VIBE}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.5,
            fontSize: '0.875rem'
          }}
        >
          <Link href={CONTACT_HREF} color="primary" underline="hover">
            Contact us
          </Link>
          {' · '}
          <Link component={AppLink} to={routes.privacy} color="primary" underline="hover">
            Privacy
          </Link>
          {' · '}
          <Link component={AppLink} to={routes.credits} color="primary" underline="hover">
            Credits
          </Link>
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: 'block',
            mt: 0.5,
            fontSize: '0.875rem'
          }}
        >
          © {year} Nihongoes · Not a single right is reserved.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
