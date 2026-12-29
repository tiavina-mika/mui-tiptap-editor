import type { Theme } from '@mui/material';

import { getPalette } from '@/utils/app.utils';

const classes = {
  separator: (theme: Theme) => ({
    width: 1,
    height: 18,
    marginLeft: 4,
    marginRight: 4,
    backgroundColor: getPalette(theme).divider,
    // nothing to separate after the last group
    '&:last-child': {
      display: 'none',
    },
  }),
};

const ToolbarSeparator = () => <span aria-hidden css={classes.separator} />;

export default ToolbarSeparator;
