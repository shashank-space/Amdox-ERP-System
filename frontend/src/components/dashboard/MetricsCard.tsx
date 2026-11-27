import {
  Avatar,
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  color?: string;
}

const MetricsCard = ({
  title,
  value,
  subtitle,
  icon,
  color = "#1976d2",
}: MetricsCardProps) => {
  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 3,
        height: "100%",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: 6,
        },
      }}
    >

      <CardContent>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <Box>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {title}
            </Typography>


            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                mt: 1,
              }}
            >
              {value}
            </Typography>


            {subtitle && (

              <Typography
                variant="caption"
                sx={{
                  color: "success.main",
                  mt: 0.5,
                  display: "block",
                }}
              >
                {subtitle}
              </Typography>

            )}

          </Box>


          <Avatar
            sx={{
              bgcolor: color,
              width: 56,
              height: 56,
            }}
          >
            {icon}
          </Avatar>

        </Box>

      </CardContent>

    </Card>
  );
};

export default MetricsCard;