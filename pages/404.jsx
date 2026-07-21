import NextLink from 'components/NextLink';
import FigureImage from 'components/FigureImage';

export default function Custom404() {
  return (
    <div className="container text-center py-16">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <FigureImage
            src="/img/img-404.webp"
            width={400}
            height={300}
            className="mb-6 mx-auto"
          />
          <h1 className="display-4 oswald text-uppercase mb-3">404 - Page Not Found</h1>
          <p className="roboto text-muted mb-6">
            The page you are looking for does not exist or has been moved.
          </p>
          <NextLink
            href="/"
            title="Go Back Home"
            className="btn btn-primary text-white rounded-pill px-5"
          />
        </div>
      </div>
    </div>
  );
}
