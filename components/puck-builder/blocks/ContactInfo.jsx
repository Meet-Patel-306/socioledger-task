import { MapPin, Phone, Mail } from "lucide-react";

const contactIcons = {
  location: MapPin,
  phone: Phone,
  email: Mail,
};

export const ContactInfoBlock = ({
  items = [],
  iconColor = "#D6B85A",
  textColor = "#E5E1D8",
  iconSize = 22,
  gap = 4,
  //   className = "",
}) => {
  return (
    <div className={`flex flex-col gap-${gap} `}>
      {items.map((item, index) => {
        const Icon = contactIcons[item.icon];

        if (!Icon) return null;

        return (
          <div key={index} className="flex items-start gap-4">
            <Icon
              size={iconSize}
              className="mt-0.5 shrink-0"
              style={{ color: iconColor }}
            />
            <p
              className="m-0 text-base leading-relaxed"
              style={{ color: textColor }}
            >
              {item.text}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default ContactInfoBlock;

export const ContactInfo = {
  fields: {
    items: {
      type: "array",
      label: "Contact Details",

      arrayFields: {
        icon: {
          type: "select",
          label: "Select Icon",
          options: [
            { label: "Location", value: "location" },
            { label: "Phone", value: "phone" },
            { label: "Email", value: "email" },
          ],
        },

        text: {
          type: "textarea",
          label: "Contact Text",
        },
      },

      defaultItemProps: {
        icon: "location",
        text: "Enter your contact information",
      },
    },

    iconColor: {
      type: "text",
      label: "Icon Color",
    },

    textColor: {
      type: "text",
      label: "Text Color",
    },

    iconSize: {
      type: "number",
      label: "Icon Size",
    },

    gap: {
      type: "number",
      label: "Item Gap",
    },

    // className: {
    //   type: "text",
    //   label: "Tailwind Classes",
    // },
  },

  defaultProps: {
    items: [
      {
        icon: "location",
        text: "VELOCITY BUSINESS HUB, 603, LP SAVANI RD, TGB, ADAJAN GAM, ADAJAN, SURAT, GUJARAT 395009",
      },
      {
        icon: "phone",
        text: "+919099142400",
      },
      {
        icon: "email",
        text: "jenish+backup@aanyor.com",
      },
    ],
    iconColor: "#D6B85A",
    textColor: "#E5E1D8",
    iconSize: 22,
    gap: 4,
    // className: "",
  },

  render: (props) => <ContactInfoBlock {...props} />,
};
