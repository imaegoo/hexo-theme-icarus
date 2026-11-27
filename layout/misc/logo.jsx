/**
 * The logo image of the navbar and the footer.
 *
 * Adapted from the upstream component: this fork drives the light/dark logo switch with the
 * `.logo-img` / `.logo-img-dark` classes toggled by source/css/night.styl and source/js/imaegoo/night.js,
 * so both images are always rendered and CSS decides which one is visible. The `appearance` prop is
 * kept for API compatibility with the upstream callers.
 */
const { Component } = require('inferno');

module.exports = class extends Component {
    render() {
        const { src, darkSrc, alt } = this.props;
        if (darkSrc) {
            return [
                <img class="logo-img" src={src} alt={alt} height="28" />,
                <img class="logo-img-dark" src={darkSrc} alt={alt} height="28" />
            ];
        }
        return <img src={src} alt={alt} height="28" />;
    }
};
