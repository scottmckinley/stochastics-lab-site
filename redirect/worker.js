// Sends every visit to the old address (stochastics-lab.net) to the new site.
// The old Shiny app had a single page, so all paths go to the new home page.
export default {
  fetch() {
    return Response.redirect('https://stochastics-lab.app/', 301);
  },
};
