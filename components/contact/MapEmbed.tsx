export default function MapEmbed() {
  return (
    <div className="w-full overflow-hidden rounded-xl shadow-md aspect-[16/9] sm:aspect-[4/3]">
      <iframe
        title="Green Valley Wholesale Supermarket location on Google Maps"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.1683068099866!2d144.87880827677!3d-37.72014097202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad6574d2ef77a3b%3A0x2e93e7dca42c3a45!2s134%20Gladstone%20Park%20Dr%2C%20Gladstone%20Park%20VIC%203043!5e0!3m2!1sen!2sau!4v1716000000000!5m2!1sen!2sau"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
